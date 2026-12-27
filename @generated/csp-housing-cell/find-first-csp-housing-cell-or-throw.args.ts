import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';
import { Type } from 'class-transformer';
import { CspHousingCellOrderByWithRelationInput } from './csp-housing-cell-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingCellScalarFieldEnum } from './csp-housing-cell-scalar-field.enum';

@ArgsType()
export class FindFirstCspHousingCellOrThrowArgs {

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    @Type(() => CspHousingCellWhereInput)
    where?: CspHousingCellWhereInput;

    @Field(() => [CspHousingCellOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingCellOrderByWithRelationInput>;

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspHousingCellScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspHousingCellScalarFieldEnum>;
}
