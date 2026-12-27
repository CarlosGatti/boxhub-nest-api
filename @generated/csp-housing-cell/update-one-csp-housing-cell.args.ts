import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingCellUpdateInput } from './csp-housing-cell-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';

@ArgsType()
export class UpdateOneCspHousingCellArgs {

    @Field(() => CspHousingCellUpdateInput, {nullable:false})
    @Type(() => CspHousingCellUpdateInput)
    data!: CspHousingCellUpdateInput;

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingCellWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;
}
