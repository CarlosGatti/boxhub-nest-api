import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotWhereInput } from './csp-accountability-snapshot-where.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotOrderByWithAggregationInput } from './csp-accountability-snapshot-order-by-with-aggregation.input';
import { CspAccountabilitySnapshotScalarFieldEnum } from './csp-accountability-snapshot-scalar-field.enum';
import { CspAccountabilitySnapshotScalarWhereWithAggregatesInput } from './csp-accountability-snapshot-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCountAggregateInput } from './csp-accountability-snapshot-count-aggregate.input';
import { CspAccountabilitySnapshotAvgAggregateInput } from './csp-accountability-snapshot-avg-aggregate.input';
import { CspAccountabilitySnapshotSumAggregateInput } from './csp-accountability-snapshot-sum-aggregate.input';
import { CspAccountabilitySnapshotMinAggregateInput } from './csp-accountability-snapshot-min-aggregate.input';
import { CspAccountabilitySnapshotMaxAggregateInput } from './csp-accountability-snapshot-max-aggregate.input';

@ArgsType()
export class CspAccountabilitySnapshotGroupByArgs {

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereInput)
    where?: CspAccountabilitySnapshotWhereInput;

    @Field(() => [CspAccountabilitySnapshotOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspAccountabilitySnapshotOrderByWithAggregationInput>;

    @Field(() => [CspAccountabilitySnapshotScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspAccountabilitySnapshotScalarFieldEnum>;

    @Field(() => CspAccountabilitySnapshotScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspAccountabilitySnapshotScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspAccountabilitySnapshotCountAggregateInput, {nullable:true})
    _count?: CspAccountabilitySnapshotCountAggregateInput;

    @Field(() => CspAccountabilitySnapshotAvgAggregateInput, {nullable:true})
    _avg?: CspAccountabilitySnapshotAvgAggregateInput;

    @Field(() => CspAccountabilitySnapshotSumAggregateInput, {nullable:true})
    _sum?: CspAccountabilitySnapshotSumAggregateInput;

    @Field(() => CspAccountabilitySnapshotMinAggregateInput, {nullable:true})
    _min?: CspAccountabilitySnapshotMinAggregateInput;

    @Field(() => CspAccountabilitySnapshotMaxAggregateInput, {nullable:true})
    _max?: CspAccountabilitySnapshotMaxAggregateInput;
}
