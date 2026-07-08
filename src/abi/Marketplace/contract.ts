import { ContractBase } from '../abi.support.js'
import { listings, owner, paymentToken } from './functions.js'
import type { ListingsParams } from './functions.js'

export class Contract extends ContractBase {
    listings(_0: ListingsParams["_0"], _1: ListingsParams["_1"]) {
        return this.eth_call(listings, {_0, _1})
    }

    owner() {
        return this.eth_call(owner, {})
    }

    paymentToken() {
        return this.eth_call(paymentToken, {})
    }
}
