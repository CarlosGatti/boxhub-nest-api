import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentWhereInput } from './csp-housing-assignment-where.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentOrderByWithRelationInput } from './csp-housing-assignment-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingAssignmentScalarFieldEnum } from './csp-housing-assignment-scalar-field.enum';

@ArgsType()
export class FindFirstCspHousingAssignmentOrThrowArgs {

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    @Type(() => CspHousingAssignmentWhereInput)
    where?: CspHousingAssignmentWhereInput;

    @Field(() => [CspHousingAssignmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingAssignmentOrderByWithRelationInput>;

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspHousingAssignmentScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspHousingAssignmentScalarFieldEnum>;
}
