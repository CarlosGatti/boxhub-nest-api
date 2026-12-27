import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentOrderByWithRelationInput } from './csp-porter-assignment-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentScalarFieldEnum } from './csp-porter-assignment-scalar-field.enum';

@ArgsType()
export class FindFirstCspPorterAssignmentOrThrowArgs {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;

    @Field(() => [CspPorterAssignmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterAssignmentOrderByWithRelationInput>;

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspPorterAssignmentScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspPorterAssignmentScalarFieldEnum>;
}
