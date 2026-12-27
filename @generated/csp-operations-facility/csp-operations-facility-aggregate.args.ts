import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityOrderByWithRelationInput } from './csp-operations-facility-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityCountAggregateInput } from './csp-operations-facility-count-aggregate.input';
import { CspOperationsFacilityMinAggregateInput } from './csp-operations-facility-min-aggregate.input';
import { CspOperationsFacilityMaxAggregateInput } from './csp-operations-facility-max-aggregate.input';

@ArgsType()
export class CspOperationsFacilityAggregateArgs {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => [CspOperationsFacilityOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspOperationsFacilityOrderByWithRelationInput>;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspOperationsFacilityCountAggregateInput, {nullable:true})
    _count?: CspOperationsFacilityCountAggregateInput;

    @Field(() => CspOperationsFacilityMinAggregateInput, {nullable:true})
    _min?: CspOperationsFacilityMinAggregateInput;

    @Field(() => CspOperationsFacilityMaxAggregateInput, {nullable:true})
    _max?: CspOperationsFacilityMaxAggregateInput;
}
