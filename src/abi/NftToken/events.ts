import { address, bool, uint256, uint64 } from '@subsquid/evm-codec'
import { event, indexed } from '../abi.support.js'
import type { EventParams as EParams } from '../abi.support.js'

/** Approval(address,address,uint256) */
export const Approval = event('0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925', {
    owner: indexed(address),
    approved: indexed(address),
    tokenId: indexed(uint256),
})
export type ApprovalEventArgs = EParams<typeof Approval>

/** ApprovalForAll(address,address,bool) */
export const ApprovalForAll = event('0x17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31', {
    owner: indexed(address),
    operator: indexed(address),
    approved: bool,
})
export type ApprovalForAllEventArgs = EParams<typeof ApprovalForAll>

/** BatchMetadataUpdate(uint256,uint256) */
export const BatchMetadataUpdate = event('0x6bd5c950a8d8df17f772f5af37cb3655737899cbf903264b9795592da439661c', {
    _fromTokenId: uint256,
    _toTokenId: uint256,
})
export type BatchMetadataUpdateEventArgs = EParams<typeof BatchMetadataUpdate>

/** Initialized(uint64) */
export const Initialized = event('0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2', {
    version: uint64,
})
export type InitializedEventArgs = EParams<typeof Initialized>

/** MetadataUpdate(uint256) */
export const MetadataUpdate = event('0xf8e1a15aba9398e019f0b49df1a4fde98ee17ae345cb5f6b5e2c27f5033e8ce7', {
    _tokenId: uint256,
})
export type MetadataUpdateEventArgs = EParams<typeof MetadataUpdate>

/** OwnershipTransferred(address,address) */
export const OwnershipTransferred = event('0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0', {
    previousOwner: indexed(address),
    newOwner: indexed(address),
})
export type OwnershipTransferredEventArgs = EParams<typeof OwnershipTransferred>

/** Transfer(address,address,uint256) */
export const Transfer = event('0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef', {
    from: indexed(address),
    to: indexed(address),
    tokenId: indexed(uint256),
})
export type TransferEventArgs = EParams<typeof Transfer>
