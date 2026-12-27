import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestOrderByWithRelationInput } from './csp-shift-handoff-request-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffRequestScalarFieldEnum } from './csp-shift-handoff-request-scalar-field.enum';

@ArgsType()
export class FindFirstCspShiftHandoffRequestOrThrowArgs {

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereInput)
    where?: CspShiftHandoffRequestWhereInput;

    @Field(() => [CspShiftHandoffRequestOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspShiftHandoffRequestOrderByWithRelationInput>;

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspShiftHandoffRequestScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspShiftHandoffRequestScalarFieldEnum>;
}
