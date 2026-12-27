import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentWhereInput } from './csp-housing-assignment-where.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentOrderByWithAggregationInput } from './csp-housing-assignment-order-by-with-aggregation.input';
import { CspHousingAssignmentScalarFieldEnum } from './csp-housing-assignment-scalar-field.enum';
import { CspHousingAssignmentScalarWhereWithAggregatesInput } from './csp-housing-assignment-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspHousingAssignmentCountAggregateInput } from './csp-housing-assignment-count-aggregate.input';
import { CspHousingAssignmentAvgAggregateInput } from './csp-housing-assignment-avg-aggregate.input';
import { CspHousingAssignmentSumAggregateInput } from './csp-housing-assignment-sum-aggregate.input';
import { CspHousingAssignmentMinAggregateInput } from './csp-housing-assignment-min-aggregate.input';
import { CspHousingAssignmentMaxAggregateInput } from './csp-housing-assignment-max-aggregate.input';

@ArgsType()
export class CspHousingAssignmentGroupByArgs {

    @Field(() => CspHousingAssignmentWhereInput, {nullable:true})
    @Type(() => CspHousingAssignmentWhereInput)
    where?: CspHousingAssignmentWhereInput;

    @Field(() => [CspHousingAssignmentOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspHousingAssignmentOrderByWithAggregationInput>;

    @Field(() => [CspHousingAssignmentScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspHousingAssignmentScalarFieldEnum>;

    @Field(() => CspHousingAssignmentScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspHousingAssignmentScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspHousingAssignmentCountAggregateInput, {nullable:true})
    _count?: CspHousingAssignmentCountAggregateInput;

    @Field(() => CspHousingAssignmentAvgAggregateInput, {nullable:true})
    _avg?: CspHousingAssignmentAvgAggregateInput;

    @Field(() => CspHousingAssignmentSumAggregateInput, {nullable:true})
    _sum?: CspHousingAssignmentSumAggregateInput;

    @Field(() => CspHousingAssignmentMinAggregateInput, {nullable:true})
    _min?: CspHousingAssignmentMinAggregateInput;

    @Field(() => CspHousingAssignmentMaxAggregateInput, {nullable:true})
    _max?: CspHousingAssignmentMaxAggregateInput;
}
