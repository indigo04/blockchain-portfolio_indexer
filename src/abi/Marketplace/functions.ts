import { address, bool, struct, uint256 } from '@subsquid/evm-codec'
import { func } from '../abi.support.js'
import type { FunctionArguments, FunctionReturn } from '../abi.support.js'

/** buyNft(address,uint256) */
export const buyNft = func('0x4ddf4f8f', {
    nftContract: address,
    tokenId: uint256,
})
export type BuyNftParams = FunctionArguments<typeof buyNft>
export type BuyNftReturn = FunctionReturn<typeof buyNft>

/** cancelListing(address,uint256) */
export const cancelListing = func('0xb2ddee06', {
    nftContract: address,
    tokenId: uint256,
})
export type CancelListingParams = FunctionArguments<typeof cancelListing>
export type CancelListingReturn = FunctionReturn<typeof cancelListing>

/** initialize(address,address) */
export const initialize = func('0x485cc955', {
    initialOwner: address,
    _paymentToken: address,
})
export type InitializeParams = FunctionArguments<typeof initialize>
export type InitializeReturn = FunctionReturn<typeof initialize>

/** listNft(address,uint256,uint256) */
export const listNft = func('0xc922b17c', {
    nftContract: address,
    tokenId: uint256,
    price: uint256,
})
export type ListNftParams = FunctionArguments<typeof listNft>
export type ListNftReturn = FunctionReturn<typeof listNft>

/** listings(address,uint256) */
export const listings = func('0x0007df30', {
    _0: address,
    _1: uint256,
}, struct({
    seller: address,
    nftContract: address,
    tokenId: uint256,
    price: uint256,
    active: bool,
}))
export type ListingsParams = FunctionArguments<typeof listings>
export type ListingsReturn = FunctionReturn<typeof listings>

/** owner() */
export const owner = func('0x8da5cb5b', {}, address)
export type OwnerParams = FunctionArguments<typeof owner>
export type OwnerReturn = FunctionReturn<typeof owner>

/** paymentToken() */
export const paymentToken = func('0x3013ce29', {}, address)
export type PaymentTokenParams = FunctionArguments<typeof paymentToken>
export type PaymentTokenReturn = FunctionReturn<typeof paymentToken>

/** renounceOwnership() */
export const renounceOwnership = func('0x715018a6', {})
export type RenounceOwnershipParams = FunctionArguments<typeof renounceOwnership>
export type RenounceOwnershipReturn = FunctionReturn<typeof renounceOwnership>

/** transferOwnership(address) */
export const transferOwnership = func('0xf2fde38b', {
    newOwner: address,
})
export type TransferOwnershipParams = FunctionArguments<typeof transferOwnership>
export type TransferOwnershipReturn = FunctionReturn<typeof transferOwnership>
