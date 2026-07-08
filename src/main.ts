import { EvmBatchProcessor } from "@subsquid/evm-processor";
import { TypeormDatabase } from "@subsquid/typeorm-store";
import * as marketplaceAbi from "./abi/Marketplace";
import * as factoryAbi from "./abi/NftFactory";
import { CollectionCreated, Listing, Status } from "./model";

const NFTFACTORY_ADDRESS =
  "0xAF53BCC64E1391E6A2501c6aB2E8f0A2170E53f0".toLowerCase();

const MARKETPLACE_ADDRESS =
  "0xb3501Bb4d129A14831197C0c7793A5ce077Ca693".toLowerCase();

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
      transaction: true,
    },
    transaction: {
      from: true,
    },
  })
  .setBlockRange({
    from: 11221101,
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

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      const addr = log.address.toLowerCase();
      const topic0 = log.topics[0];

      if (
        addr === NFTFACTORY_ADDRESS &&
        topic0 === factoryAbi.events.CollectionCreated.topic
      ) {
        let { collectionAddress, name, symbol } =
          factoryAbi.events.CollectionCreated.decode(log);

        const id = collectionAddress.toLowerCase();

        collectionsMap.set(
          id,
          new CollectionCreated({
            id: id,
            block: block.header.height,
            collectionAddress: id,
            creator: log.transaction?.from.toLowerCase() || "",
            name,
            symbol,
            txHash: log.transactionHash,
          }),
        );
      }

      if (
        addr === MARKETPLACE_ADDRESS &&
        topic0 === marketplaceAbi.events.NFTListed.topic
      ) {
        let { tokenId, price, nftContract, seller } =
          marketplaceAbi.events.NFTListed.decode(log);

        const listingId = `${nftContract.toLowerCase()}-${tokenId.toString()}`;

        listingsMap.set(
          listingId,
          new Listing({
            id: listingId,
            block: block.header.height,
            tokenId: BigInt(tokenId),
            price: BigInt(price),
            collectionAddress: nftContract.toLowerCase(),
            status: Status.Active,
            seller: seller.toLowerCase(),
            txHash: log.transactionHash,
          }),
        );
      }

      if (
        addr === MARKETPLACE_ADDRESS &&
        topic0 === marketplaceAbi.events.NFTSold.topic
      ) {
        let { tokenId, nftContract } =
          marketplaceAbi.events.NFTSold.decode(log);

        const listingId = `${nftContract.toLowerCase()}-${tokenId.toString()}`;

        let listing =
          listingsMap.get(listingId) ||
          (await ctx.store.get(Listing, listingId));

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

        let listing =
          listingsMap.get(listingId) ||
          (await ctx.store.get(Listing, listingId));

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

  if (collectionsMap.size > 0)
    await ctx.store.upsert([...collectionsMap.values()]);

  if (listingsMap.size > 0) await ctx.store.upsert([...listingsMap.values()]);
});
