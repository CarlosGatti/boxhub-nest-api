import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellCreateWithoutTierInput } from './csp-housing-cell-create-without-tier.input';
import { Type } from 'class-transformer';
import { CspHousingCellCreateOrConnectWithoutTierInput } from './csp-housing-cell-create-or-connect-without-tier.input';
import { CspHousingCellUpsertWithWhereUniqueWithoutTierInput } from './csp-housing-cell-upsert-with-where-unique-without-tier.input';
import { CspHousingCellCreateManyTierInputEnvelope } from './csp-housing-cell-create-many-tier-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { CspHousingCellUpdateWithWhereUniqueWithoutTierInput } from './csp-housing-cell-update-with-where-unique-without-tier.input';
import { CspHousingCellUpdateManyWithWhereWithoutTierInput } from './csp-housing-cell-update-many-with-where-without-tier.input';
import { CspHousingCellScalarWhereInput } from './csp-housing-cell-scalar-where.input';

@InputType()
export class CspHousingCellUncheckedUpdateManyWithoutTierNestedInput {

    @Field(() => [CspHousingCellCreateWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellCreateWithoutTierInput)
    create?: Array<CspHousingCellCreateWithoutTierInput>;

    @Field(() => [CspHousingCellCreateOrConnectWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellCreateOrConnectWithoutTierInput)
    connectOrCreate?: Array<CspHousingCellCreateOrConnectWithoutTierInput>;

    @Field(() => [CspHousingCellUpsertWithWhereUniqueWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellUpsertWithWhereUniqueWithoutTierInput)
    upsert?: Array<CspHousingCellUpsertWithWhereUniqueWithoutTierInput>;

    @Field(() => CspHousingCellCreateManyTierInputEnvelope, {nullable:true})
    @Type(() => CspHousingCellCreateManyTierInputEnvelope)
    createMany?: CspHousingCellCreateManyTierInputEnvelope;

    @Field(() => [CspHousingCellWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingCellWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>>;

    @Field(() => [CspHousingCellWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingCellWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>>;

    @Field(() => [CspHousingCellWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingCellWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>>;

    @Field(() => [CspHousingCellWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingCellWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>>;

    @Field(() => [CspHousingCellUpdateWithWhereUniqueWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellUpdateWithWhereUniqueWithoutTierInput)
    update?: Array<CspHousingCellUpdateWithWhereUniqueWithoutTierInput>;

    @Field(() => [CspHousingCellUpdateManyWithWhereWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellUpdateManyWithWhereWithoutTierInput)
    updateMany?: Array<CspHousingCellUpdateManyWithWhereWithoutTierInput>;

    @Field(() => [CspHousingCellScalarWhereInput], {nullable:true})
    @Type(() => CspHousingCellScalarWhereInput)
    deleteMany?: Array<CspHousingCellScalarWhereInput>;
}
