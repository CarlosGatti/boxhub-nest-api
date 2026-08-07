import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateWhereInput } from './defined-integration-o-auth-state-where.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateOrderByWithAggregationInput } from './defined-integration-o-auth-state-order-by-with-aggregation.input';
import { DefinedIntegrationOAuthStateScalarFieldEnum } from './defined-integration-o-auth-state-scalar-field.enum';
import { DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput } from './defined-integration-o-auth-state-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCountAggregateInput } from './defined-integration-o-auth-state-count-aggregate.input';
import { DefinedIntegrationOAuthStateAvgAggregateInput } from './defined-integration-o-auth-state-avg-aggregate.input';
import { DefinedIntegrationOAuthStateSumAggregateInput } from './defined-integration-o-auth-state-sum-aggregate.input';
import { DefinedIntegrationOAuthStateMinAggregateInput } from './defined-integration-o-auth-state-min-aggregate.input';
import { DefinedIntegrationOAuthStateMaxAggregateInput } from './defined-integration-o-auth-state-max-aggregate.input';

@ArgsType()
export class DefinedIntegrationOAuthStateGroupByArgs {

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereInput)
    where?: DefinedIntegrationOAuthStateWhereInput;

    @Field(() => [DefinedIntegrationOAuthStateOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedIntegrationOAuthStateOrderByWithAggregationInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedIntegrationOAuthStateScalarFieldEnum>;

    @Field(() => DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedIntegrationOAuthStateCountAggregateInput, {nullable:true})
    _count?: DefinedIntegrationOAuthStateCountAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateAvgAggregateInput, {nullable:true})
    _avg?: DefinedIntegrationOAuthStateAvgAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateSumAggregateInput, {nullable:true})
    _sum?: DefinedIntegrationOAuthStateSumAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateMinAggregateInput, {nullable:true})
    _min?: DefinedIntegrationOAuthStateMinAggregateInput;

    @Field(() => DefinedIntegrationOAuthStateMaxAggregateInput, {nullable:true})
    _max?: DefinedIntegrationOAuthStateMaxAggregateInput;
}
