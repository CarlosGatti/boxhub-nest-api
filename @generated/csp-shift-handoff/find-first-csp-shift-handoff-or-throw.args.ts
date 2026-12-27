import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffOrderByWithRelationInput } from './csp-shift-handoff-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffScalarFieldEnum } from './csp-shift-handoff-scalar-field.enum';

@ArgsType()
export class FindFirstCspShiftHandoffOrThrowArgs {

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereInput)
    where?: CspShiftHandoffWhereInput;

    @Field(() => [CspShiftHandoffOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspShiftHandoffOrderByWithRelationInput>;

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspShiftHandoffScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspShiftHandoffScalarFieldEnum>;
}
