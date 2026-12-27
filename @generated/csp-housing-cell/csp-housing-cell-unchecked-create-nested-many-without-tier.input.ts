import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellCreateWithoutTierInput } from './csp-housing-cell-create-without-tier.input';
import { Type } from 'class-transformer';
import { CspHousingCellCreateOrConnectWithoutTierInput } from './csp-housing-cell-create-or-connect-without-tier.input';
import { CspHousingCellCreateManyTierInputEnvelope } from './csp-housing-cell-create-many-tier-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';

@InputType()
export class CspHousingCellUncheckedCreateNestedManyWithoutTierInput {

    @Field(() => [CspHousingCellCreateWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellCreateWithoutTierInput)
    create?: Array<CspHousingCellCreateWithoutTierInput>;

    @Field(() => [CspHousingCellCreateOrConnectWithoutTierInput], {nullable:true})
    @Type(() => CspHousingCellCreateOrConnectWithoutTierInput)
    connectOrCreate?: Array<CspHousingCellCreateOrConnectWithoutTierInput>;

    @Field(() => CspHousingCellCreateManyTierInputEnvelope, {nullable:true})
    @Type(() => CspHousingCellCreateManyTierInputEnvelope)
    createMany?: CspHousingCellCreateManyTierInputEnvelope;

    @Field(() => [CspHousingCellWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingCellWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>>;
}
