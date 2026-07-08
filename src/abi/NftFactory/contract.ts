import { ContractBase } from '../abi.support.js'
import { createCollection, deployedCollections, getCollections, nftImplementation, owner } from './functions.js'
import type { CreateCollectionParams, DeployedCollectionsParams } from './functions.js'

export class Contract extends ContractBase {
    createCollection(name: CreateCollectionParams["name"], symbol: CreateCollectionParams["symbol"]) {
        return this.eth_call(createCollection, {name, symbol})
    }

    deployedCollections(_0: DeployedCollectionsParams["_0"]) {
        return this.eth_call(deployedCollections, {_0})
    }

    getCollections() {
        return this.eth_call(getCollections, {})
    }

    nftImplementation() {
        return this.eth_call(nftImplementation, {})
    }

    owner() {
        return this.eth_call(owner, {})
    }
}
