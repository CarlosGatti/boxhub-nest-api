import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotWhereInput } from './data-audit-snapshot-where.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotOrderByWithAggregationInput } from './data-audit-snapshot-order-by-with-aggregation.input';
import { DataAuditSnapshotScalarFieldEnum } from './data-audit-snapshot-scalar-field.enum';
import { DataAuditSnapshotScalarWhereWithAggregatesInput } from './data-audit-snapshot-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DataAuditSnapshotCountAggregateInput } from './data-audit-snapshot-count-aggregate.input';
import { DataAuditSnapshotAvgAggregateInput } from './data-audit-snapshot-avg-aggregate.input';
import { DataAuditSnapshotSumAggregateInput } from './data-audit-snapshot-sum-aggregate.input';
import { DataAuditSnapshotMinAggregateInput } from './data-audit-snapshot-min-aggregate.input';
import { DataAuditSnapshotMaxAggregateInput } from './data-audit-snapshot-max-aggregate.input';

@ArgsType()
export class DataAuditSnapshotGroupByArgs {

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    @Type(() => DataAuditSnapshotWhereInput)
    where?: DataAuditSnapshotWhereInput;

    @Field(() => [DataAuditSnapshotOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DataAuditSnapshotOrderByWithAggregationInput>;

    @Field(() => [DataAuditSnapshotScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DataAuditSnapshotScalarFieldEnum>;

    @Field(() => DataAuditSnapshotScalarWhereWithAggregatesInput, {nullable:true})
    having?: DataAuditSnapshotScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditSnapshotCountAggregateInput, {nullable:true})
    _count?: DataAuditSnapshotCountAggregateInput;

    @Field(() => DataAuditSnapshotAvgAggregateInput, {nullable:true})
    _avg?: DataAuditSnapshotAvgAggregateInput;

    @Field(() => DataAuditSnapshotSumAggregateInput, {nullable:true})
    _sum?: DataAuditSnapshotSumAggregateInput;

    @Field(() => DataAuditSnapshotMinAggregateInput, {nullable:true})
    _min?: DataAuditSnapshotMinAggregateInput;

    @Field(() => DataAuditSnapshotMaxAggregateInput, {nullable:true})
    _max?: DataAuditSnapshotMaxAggregateInput;
}
