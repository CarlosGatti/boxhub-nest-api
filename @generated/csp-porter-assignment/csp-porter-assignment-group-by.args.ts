import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentOrderByWithAggregationInput } from './csp-porter-assignment-order-by-with-aggregation.input';
import { CspPorterAssignmentScalarFieldEnum } from './csp-porter-assignment-scalar-field.enum';
import { CspPorterAssignmentScalarWhereWithAggregatesInput } from './csp-porter-assignment-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentCountAggregateInput } from './csp-porter-assignment-count-aggregate.input';
import { CspPorterAssignmentAvgAggregateInput } from './csp-porter-assignment-avg-aggregate.input';
import { CspPorterAssignmentSumAggregateInput } from './csp-porter-assignment-sum-aggregate.input';
import { CspPorterAssignmentMinAggregateInput } from './csp-porter-assignment-min-aggregate.input';
import { CspPorterAssignmentMaxAggregateInput } from './csp-porter-assignment-max-aggregate.input';

@ArgsType()
export class CspPorterAssignmentGroupByArgs {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;

    @Field(() => [CspPorterAssignmentOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspPorterAssignmentOrderByWithAggregationInput>;

    @Field(() => [CspPorterAssignmentScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspPorterAssignmentScalarFieldEnum>;

    @Field(() => CspPorterAssignmentScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspPorterAssignmentScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspPorterAssignmentCountAggregateInput, {nullable:true})
    _count?: CspPorterAssignmentCountAggregateInput;

    @Field(() => CspPorterAssignmentAvgAggregateInput, {nullable:true})
    _avg?: CspPorterAssignmentAvgAggregateInput;

    @Field(() => CspPorterAssignmentSumAggregateInput, {nullable:true})
    _sum?: CspPorterAssignmentSumAggregateInput;

    @Field(() => CspPorterAssignmentMinAggregateInput, {nullable:true})
    _min?: CspPorterAssignmentMinAggregateInput;

    @Field(() => CspPorterAssignmentMaxAggregateInput, {nullable:true})
    _max?: CspPorterAssignmentMaxAggregateInput;
}
