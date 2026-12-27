import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffOrderByWithRelationInput } from './csp-shift-handoff-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffCountAggregateInput } from './csp-shift-handoff-count-aggregate.input';
import { CspShiftHandoffAvgAggregateInput } from './csp-shift-handoff-avg-aggregate.input';
import { CspShiftHandoffSumAggregateInput } from './csp-shift-handoff-sum-aggregate.input';
import { CspShiftHandoffMinAggregateInput } from './csp-shift-handoff-min-aggregate.input';
import { CspShiftHandoffMaxAggregateInput } from './csp-shift-handoff-max-aggregate.input';

@ArgsType()
export class CspShiftHandoffAggregateArgs {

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

    @Field(() => CspShiftHandoffCountAggregateInput, {nullable:true})
    _count?: CspShiftHandoffCountAggregateInput;

    @Field(() => CspShiftHandoffAvgAggregateInput, {nullable:true})
    _avg?: CspShiftHandoffAvgAggregateInput;

    @Field(() => CspShiftHandoffSumAggregateInput, {nullable:true})
    _sum?: CspShiftHandoffSumAggregateInput;

    @Field(() => CspShiftHandoffMinAggregateInput, {nullable:true})
    _min?: CspShiftHandoffMinAggregateInput;

    @Field(() => CspShiftHandoffMaxAggregateInput, {nullable:true})
    _max?: CspShiftHandoffMaxAggregateInput;
}
