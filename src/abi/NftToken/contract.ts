import { ContractBase } from '../abi.support.js'
import { balanceOf, getApproved, isApprovedForAll, name, owner, ownerOf, safeMint, supportsInterface, symbol, tokenURI } from './functions.js'
import type { BalanceOfParams, GetApprovedParams, IsApprovedForAllParams, OwnerOfParams, SafeMintParams, SupportsInterfaceParams, TokenURIParams } from './functions.js'

export class Contract extends ContractBase {
    balanceOf(owner: BalanceOfParams["owner"]) {
        return this.eth_call(balanceOf, {owner})
    }

    getApproved(tokenId: GetApprovedParams["tokenId"]) {
        return this.eth_call(getApproved, {tokenId})
    }

    isApprovedForAll(owner: IsApprovedForAllParams["owner"], operator: IsApprovedForAllParams["operator"]) {
        return this.eth_call(isApprovedForAll, {owner, operator})
    }

    name() {
        return this.eth_call(name, {})
    }

    owner() {
        return this.eth_call(owner, {})
    }

    ownerOf(tokenId: OwnerOfParams["tokenId"]) {
        return this.eth_call(ownerOf, {tokenId})
    }

    safeMint(to: SafeMintParams["to"], uri: SafeMintParams["uri"]) {
        return this.eth_call(safeMint, {to, uri})
    }

    supportsInterface(interfaceId: SupportsInterfaceParams["interfaceId"]) {
        return this.eth_call(supportsInterface, {interfaceId})
    }

    symbol() {
        return this.eth_call(symbol, {})
    }

    tokenURI(tokenId: TokenURIParams["tokenId"]) {
        return this.eth_call(tokenURI, {tokenId})
    }
}
