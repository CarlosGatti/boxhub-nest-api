import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunOrderByWithAggregationInput } from './data-audit-run-order-by-with-aggregation.input';
import { DataAuditRunScalarFieldEnum } from './data-audit-run-scalar-field.enum';
import { DataAuditRunScalarWhereWithAggregatesInput } from './data-audit-run-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DataAuditRunCountAggregateInput } from './data-audit-run-count-aggregate.input';
import { DataAuditRunAvgAggregateInput } from './data-audit-run-avg-aggregate.input';
import { DataAuditRunSumAggregateInput } from './data-audit-run-sum-aggregate.input';
import { DataAuditRunMinAggregateInput } from './data-audit-run-min-aggregate.input';
import { DataAuditRunMaxAggregateInput } from './data-audit-run-max-aggregate.input';

@ArgsType()
export class DataAuditRunGroupByArgs {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => [DataAuditRunOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DataAuditRunOrderByWithAggregationInput>;

    @Field(() => [DataAuditRunScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DataAuditRunScalarFieldEnum>;

    @Field(() => DataAuditRunScalarWhereWithAggregatesInput, {nullable:true})
    having?: DataAuditRunScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditRunCountAggregateInput, {nullable:true})
    _count?: DataAuditRunCountAggregateInput;

    @Field(() => DataAuditRunAvgAggregateInput, {nullable:true})
    _avg?: DataAuditRunAvgAggregateInput;

    @Field(() => DataAuditRunSumAggregateInput, {nullable:true})
    _sum?: DataAuditRunSumAggregateInput;

    @Field(() => DataAuditRunMinAggregateInput, {nullable:true})
    _min?: DataAuditRunMinAggregateInput;

    @Field(() => DataAuditRunMaxAggregateInput, {nullable:true})
    _max?: DataAuditRunMaxAggregateInput;
}
