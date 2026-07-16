import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, IntColumn as IntColumn_, StringColumn as StringColumn_, Index as Index_, ManyToOne as ManyToOne_, Relation as Relation_, BigIntColumn as BigIntColumn_} from "@subsquid/typeorm-store"
import {CollectionCreated} from "./collectionCreated.model"
import {Status} from "./_status"

@Entity_()
export class Listing {
    constructor(props?: Partial<Listing>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @IntColumn_({nullable: false})
    block!: number

    @Index_()
    @StringColumn_({nullable: false})
    seller!: string

    @Index_()
    @ManyToOne_(() => CollectionCreated, {nullable: true})
    collection!: Relation_<CollectionCreated>

    @Column_("varchar", {length: 9, nullable: false})
    status!: Status

    @BigIntColumn_({nullable: false})
    tokenId!: bigint

    @BigIntColumn_({nullable: false})
    price!: bigint

    @StringColumn_({nullable: false})
    txHash!: string
}
