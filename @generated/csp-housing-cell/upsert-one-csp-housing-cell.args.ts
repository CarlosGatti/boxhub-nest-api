import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingCellCreateInput } from './csp-housing-cell-create.input';
import { CspHousingCellUpdateInput } from './csp-housing-cell-update.input';

@ArgsType()
export class UpsertOneCspHousingCellArgs {

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingCellWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;

    @Field(() => CspHousingCellCreateInput, {nullable:false})
    @Type(() => CspHousingCellCreateInput)
    create!: CspHousingCellCreateInput;

    @Field(() => CspHousingCellUpdateInput, {nullable:false})
    @Type(() => CspHousingCellUpdateInput)
    update!: CspHousingCellUpdateInput;
}
