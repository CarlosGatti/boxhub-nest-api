import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventOrderByWithRelationInput } from './csp-porter-assignment-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentEventScalarFieldEnum } from './csp-porter-assignment-event-scalar-field.enum';

@ArgsType()
export class FindFirstCspPorterAssignmentEventOrThrowArgs {

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereInput)
    where?: CspPorterAssignmentEventWhereInput;

    @Field(() => [CspPorterAssignmentEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterAssignmentEventOrderByWithRelationInput>;

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspPorterAssignmentEventScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspPorterAssignmentEventScalarFieldEnum>;
}
