import { address, string, uint64 } from '@subsquid/evm-codec'
import { event, indexed } from '../abi.support.js'
import type { EventParams as EParams } from '../abi.support.js'

/** CollectionCreated(address,address,string,string) */
export const CollectionCreated = event('0x5fead977881b23a0dbf2f905699203f29cefea57a576d2d4f412523191258e84', {
    collectionAddress: indexed(address),
    creator: indexed(address),
    name: string,
    symbol: string,
})
export type CollectionCreatedEventArgs = EParams<typeof CollectionCreated>

/** Initialized(uint64) */
export const Initialized = event('0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2', {
    version: uint64,
})
export type InitializedEventArgs = EParams<typeof Initialized>

/** OwnershipTransferred(address,address) */
export const OwnershipTransferred = event('0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0', {
    previousOwner: indexed(address),
    newOwner: indexed(address),
})
export type OwnershipTransferredEventArgs = EParams<typeof OwnershipTransferred>
