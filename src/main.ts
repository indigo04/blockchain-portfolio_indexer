import { EvmBatchProcessor } from "@subsquid/evm-processor";
import { TypeormDatabase } from "@subsquid/typeorm-store";
import * as marketplaceAbi from "./abi/Marketplace";
import * as factoryAbi from "./abi/NftFactory";
import * as tokenABI from "./abi/WilToken";
import { CollectionCreated, Listing, Status, Minted } from "./model";
import { In } from "typeorm";

const NFTFACTORY_ADDRESS =
  "0x594A089a67Fce318977b23cD7e89340fA588133C".toLowerCase();

const MARKETPLACE_ADDRESS =
  "0xF2f314a96650dDBb29a5024363779e154fC74248".toLowerCase();

const WIL_TOKEN_ADDRESS =
  "0x31D9052DfC3A6Ed999a64595B27863E2DDA1d79B".toLowerCase();

const processor = new EvmBatchProcessor()
  .setGateway({
    url: "https://v2.archive.subsquid.io/network/ethereum-sepolia",
    apiKey: "sqd_data_4EpUqGGxqpt5idoA_p7rvPRQ4PuAPmbJAwQGsscjvbJIaZ53O",
  })
  .setRpcEndpoint({
    url: "https://sepolia.infura.io/v3/c841b689ce724de99767a68bebb5ebfb",
    rateLimit: 1,
    maxBatchCallSize: 1,
  })
  .setFinalityConfirmation(10)
  .setFields({
    log: {
      address: true,
      topics: true,
      data: true,
      transactionHash: true,
    },
  })
  .setBlockRange({
    from: 11276499,
  })
  .addLog({
    address: [WIL_TOKEN_ADDRESS],
    topic0: [tokenABI.events.Minted.topic],
  })
  .addLog({
    address: [NFTFACTORY_ADDRESS],
    topic0: [factoryAbi.events.CollectionCreated.topic],
  })
  .addLog({
    address: [MARKETPLACE_ADDRESS],
    topic0: [
      marketplaceAbi.events.NFTListed.topic,
      marketplaceAbi.events.NFTSold.topic,
      marketplaceAbi.events.ListingCanceled.topic,
    ],
  });
const db = new TypeormDatabase({ supportHotBlocks: true });

processor.run(db, async (ctx) => {
  const listingsMap = new Map<string, Listing>();
  const collectionsMap = new Map<string, CollectionCreated>();
  const minteds: Minted[] = [];

  const neededListingIds = new Set<string>();
  const neededCollectionIds = new Set<string>();

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      const addr = log.address.toLowerCase();
      const topic0 = log.topics[0];

      if (topic0 === marketplaceAbi.events.NFTListed.topic) {
        const decoded = marketplaceAbi.events.NFTListed.decode(log);
        neededCollectionIds.add(decoded.nftContract.toLowerCase());
      }

      if (addr === MARKETPLACE_ADDRESS) {
        if (
          topic0 === marketplaceAbi.events.NFTSold.topic ||
          topic0 === marketplaceAbi.events.ListingCanceled.topic
        ) {
          let decoded;
          if (topic0 === marketplaceAbi.events.NFTSold.topic) {
            decoded = marketplaceAbi.events.NFTSold.decode(log);
          } else {
            decoded = marketplaceAbi.events.ListingCanceled.decode(log);
          }
          const listingId = `${decoded.nftContract.toLowerCase()}-${decoded.tokenId.toString()}`;
          neededListingIds.add(listingId);
        }
      }
    }
  }

  if (neededListingIds.size > 0) {
    const existingListings = await ctx.store.findBy(Listing, {
      id: In([...neededListingIds]),
    });
    for (const listing of existingListings) {
      listingsMap.set(listing.id, listing);
    }
  }

  const collectionsDbMap = new Map<string, CollectionCreated>();
  if (neededCollectionIds.size > 0) {
    const existingCollections = await ctx.store.findBy(CollectionCreated, {
      id: In([...neededCollectionIds]),
    });
    for (const col of existingCollections) {
      collectionsDbMap.set(col.id, col);
    }
  }

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      const addr = log.address.toLowerCase();
      const topic0 = log.topics[0];

      if (
        addr === WIL_TOKEN_ADDRESS &&
        topic0 === tokenABI.events.Minted.topic
      ) {
        let { to, amount } = tokenABI.events.Minted.decode(log);

        minteds.push(
          new Minted({
            id: log.id,
            block: block.header.height,
            to: to.toLowerCase(),
            amount: amount,
            txHash: log.transactionHash,
          }),
        );
      }

      if (
        addr === NFTFACTORY_ADDRESS &&
        topic0 === factoryAbi.events.CollectionCreated.topic
      ) {
        let { collectionAddress, name, symbol, creator } =
          factoryAbi.events.CollectionCreated.decode(log);

        const id = collectionAddress.toLowerCase();
        const collection = new CollectionCreated({
          id: id,
          block: block.header.height,
          collectionAddress: id,
          creator: creator.toLowerCase(),
          name,
          symbol,
          txHash: log.transactionHash,
        });

        collectionsMap.set(id, collection);
      }

      if (
        addr === MARKETPLACE_ADDRESS &&
        topic0 === marketplaceAbi.events.NFTListed.topic
      ) {
        let { tokenId, price, nftContract, seller } =
          marketplaceAbi.events.NFTListed.decode(log);

        const colId = nftContract.toLowerCase();
        const listingId = `${nftContract.toLowerCase()}-${tokenId.toString()}`;

        const collection =
          collectionsMap.get(colId) || collectionsDbMap.get(colId);

        if (collection) {
          listingsMap.set(
            listingId,
            new Listing({
              id: listingId,
              block: block.header.height,
              tokenId: BigInt(tokenId),
              price: BigInt(price),
              collection: collection,
              status: Status.Active,
              seller: seller.toLowerCase(),
              txHash: log.transactionHash,
            }),
          );
        } else {
          ctx.log.error(
            `Cannot list NFT. Collection ${colId} was not found in DB or current batch.`,
          );
        }
      }

      if (
        addr === MARKETPLACE_ADDRESS &&
        topic0 === marketplaceAbi.events.NFTSold.topic
      ) {
        let { tokenId, nftContract } =
          marketplaceAbi.events.NFTSold.decode(log);

        const listingId = `${nftContract.toLowerCase()}-${tokenId.toString()}`;

        let listing = listingsMap.get(listingId);

        if (listing) {
          listing.status = Status.Sold;
          listingsMap.set(listingId, listing);
        } else {
          ctx.log.warn(
            `Listing ${listingId} sold but not found in DB or current batch`,
          );
        }
      }

      if (
        addr === MARKETPLACE_ADDRESS &&
        topic0 === marketplaceAbi.events.ListingCanceled.topic
      ) {
        let { tokenId, nftContract } =
          marketplaceAbi.events.ListingCanceled.decode(log);

        const listingId = `${nftContract.toLowerCase()}-${tokenId.toString()}`;

        let listing = listingsMap.get(listingId);

        if (listing) {
          listing.status = Status.Cancelled;
          listingsMap.set(listingId, listing);
        } else {
          ctx.log.warn(
            `Listing ${listingId} canceled but not found in DB or current batch`,
          );
        }
      }
    }
  }

  if (collectionsMap.size > 0) {
    await ctx.store.save([...collectionsMap.values()]);
  }

  if (listingsMap.size > 0) {
    await ctx.store.save([...listingsMap.values()]);
  }

  if (minteds.length > 0) {
    await ctx.store.save(minteds);
  }
});
