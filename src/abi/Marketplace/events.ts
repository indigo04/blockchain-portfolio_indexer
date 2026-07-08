import { address, uint256, uint64 } from '@subsquid/evm-codec'
import { event, indexed } from '../abi.support.js'
import type { EventParams as EParams } from '../abi.support.js'

/** Initialized(uint64) */
export const Initialized = event('0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2', {
    version: uint64,
})
export type InitializedEventArgs = EParams<typeof Initialized>

/** ListingCanceled(address,address,uint256) */
export const ListingCanceled = event('0xfb87149f10f1ffda9c1df55fae0d68fe643c8be0790eec2f859205ed312cd68b', {
    seller: indexed(address),
    nftContract: indexed(address),
    tokenId: indexed(uint256),
})
export type ListingCanceledEventArgs = EParams<typeof ListingCanceled>

/** NFTListed(address,address,uint256,uint256) */
export const NFTListed = event('0xbeab3a2bb824b124a8a1eb465eec003338d61b414db132d37e9b3a984fdcf010', {
    seller: indexed(address),
    nftContract: indexed(address),
    tokenId: indexed(uint256),
    price: uint256,
})
export type NFTListedEventArgs = EParams<typeof NFTListed>

/** NFTSold(address,address,uint256,uint256) */
export const NFTSold = event('0xf6ccc0cf89c21c54724ea6ef2ec01da8fe33a1cebe06607e160fd78483eba302', {
    buyer: indexed(address),
    nftContract: indexed(address),
    tokenId: indexed(uint256),
    price: uint256,
})
export type NFTSoldEventArgs = EParams<typeof NFTSold>

/** OwnershipTransferred(address,address) */
export const OwnershipTransferred = event('0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0', {
    previousOwner: indexed(address),
    newOwner: indexed(address),
})
export type OwnershipTransferredEventArgs = EParams<typeof OwnershipTransferred>
