import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityOrderByWithAggregationInput } from './csp-operations-facility-order-by-with-aggregation.input';
import { CspOperationsFacilityScalarFieldEnum } from './csp-operations-facility-scalar-field.enum';
import { CspOperationsFacilityScalarWhereWithAggregatesInput } from './csp-operations-facility-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityCountAggregateInput } from './csp-operations-facility-count-aggregate.input';
import { CspOperationsFacilityMinAggregateInput } from './csp-operations-facility-min-aggregate.input';
import { CspOperationsFacilityMaxAggregateInput } from './csp-operations-facility-max-aggregate.input';

@ArgsType()
export class CspOperationsFacilityGroupByArgs {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => [CspOperationsFacilityOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspOperationsFacilityOrderByWithAggregationInput>;

    @Field(() => [CspOperationsFacilityScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspOperationsFacilityScalarFieldEnum>;

    @Field(() => CspOperationsFacilityScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspOperationsFacilityScalarWhereWithAggregatesInput;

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
