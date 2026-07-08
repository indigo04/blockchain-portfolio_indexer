import { address, array, string, uint256 } from '@subsquid/evm-codec'
import { func } from '../abi.support.js'
import type { FunctionArguments, FunctionReturn } from '../abi.support.js'

/** createCollection(string,string) */
export const createCollection = func('0x176b9b75', {
    name: string,
    symbol: string,
}, address)
export type CreateCollectionParams = FunctionArguments<typeof createCollection>
export type CreateCollectionReturn = FunctionReturn<typeof createCollection>

/** deployedCollections(uint256) */
export const deployedCollections = func('0x31d9b409', {
    _0: uint256,
}, address)
export type DeployedCollectionsParams = FunctionArguments<typeof deployedCollections>
export type DeployedCollectionsReturn = FunctionReturn<typeof deployedCollections>

/** getCollections() */
export const getCollections = func('0x46e63586', {}, array(address))
export type GetCollectionsParams = FunctionArguments<typeof getCollections>
export type GetCollectionsReturn = FunctionReturn<typeof getCollections>

/** initialize(address,address) */
export const initialize = func('0x485cc955', {
    initialOwner: address,
    _nftImplementation: address,
})
export type InitializeParams = FunctionArguments<typeof initialize>
export type InitializeReturn = FunctionReturn<typeof initialize>

/** nftImplementation() */
export const nftImplementation = func('0xf61ac58b', {}, address)
export type NftImplementationParams = FunctionArguments<typeof nftImplementation>
export type NftImplementationReturn = FunctionReturn<typeof nftImplementation>

/** owner() */
export const owner = func('0x8da5cb5b', {}, address)
export type OwnerParams = FunctionArguments<typeof owner>
export type OwnerReturn = FunctionReturn<typeof owner>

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
