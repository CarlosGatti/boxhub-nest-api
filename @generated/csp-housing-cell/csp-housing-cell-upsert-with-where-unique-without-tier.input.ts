import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingCellUpdateWithoutTierInput } from './csp-housing-cell-update-without-tier.input';
import { CspHousingCellCreateWithoutTierInput } from './csp-housing-cell-create-without-tier.input';

@InputType()
export class CspHousingCellUpsertWithWhereUniqueWithoutTierInput {

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingCellWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;

    @Field(() => CspHousingCellUpdateWithoutTierInput, {nullable:false})
    @Type(() => CspHousingCellUpdateWithoutTierInput)
    update!: CspHousingCellUpdateWithoutTierInput;

    @Field(() => CspHousingCellCreateWithoutTierInput, {nullable:false})
    @Type(() => CspHousingCellCreateWithoutTierInput)
    create!: CspHousingCellCreateWithoutTierInput;
}
