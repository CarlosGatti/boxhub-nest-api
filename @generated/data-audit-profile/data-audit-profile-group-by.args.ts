import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';
import { Type } from 'class-transformer';
import { DataAuditProfileOrderByWithAggregationInput } from './data-audit-profile-order-by-with-aggregation.input';
import { DataAuditProfileScalarFieldEnum } from './data-audit-profile-scalar-field.enum';
import { DataAuditProfileScalarWhereWithAggregatesInput } from './data-audit-profile-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DataAuditProfileCountAggregateInput } from './data-audit-profile-count-aggregate.input';
import { DataAuditProfileAvgAggregateInput } from './data-audit-profile-avg-aggregate.input';
import { DataAuditProfileSumAggregateInput } from './data-audit-profile-sum-aggregate.input';
import { DataAuditProfileMinAggregateInput } from './data-audit-profile-min-aggregate.input';
import { DataAuditProfileMaxAggregateInput } from './data-audit-profile-max-aggregate.input';

@ArgsType()
export class DataAuditProfileGroupByArgs {

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    where?: DataAuditProfileWhereInput;

    @Field(() => [DataAuditProfileOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DataAuditProfileOrderByWithAggregationInput>;

    @Field(() => [DataAuditProfileScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DataAuditProfileScalarFieldEnum>;

    @Field(() => DataAuditProfileScalarWhereWithAggregatesInput, {nullable:true})
    having?: DataAuditProfileScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditProfileCountAggregateInput, {nullable:true})
    _count?: DataAuditProfileCountAggregateInput;

    @Field(() => DataAuditProfileAvgAggregateInput, {nullable:true})
    _avg?: DataAuditProfileAvgAggregateInput;

    @Field(() => DataAuditProfileSumAggregateInput, {nullable:true})
    _sum?: DataAuditProfileSumAggregateInput;

    @Field(() => DataAuditProfileMinAggregateInput, {nullable:true})
    _min?: DataAuditProfileMinAggregateInput;

    @Field(() => DataAuditProfileMaxAggregateInput, {nullable:true})
    _max?: DataAuditProfileMaxAggregateInput;
}
