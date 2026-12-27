import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusWhereInput } from './csp-inmate-temporary-status-where.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusOrderByWithAggregationInput } from './csp-inmate-temporary-status-order-by-with-aggregation.input';
import { CspInmateTemporaryStatusScalarFieldEnum } from './csp-inmate-temporary-status-scalar-field.enum';
import { CspInmateTemporaryStatusScalarWhereWithAggregatesInput } from './csp-inmate-temporary-status-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCountAggregateInput } from './csp-inmate-temporary-status-count-aggregate.input';
import { CspInmateTemporaryStatusMinAggregateInput } from './csp-inmate-temporary-status-min-aggregate.input';
import { CspInmateTemporaryStatusMaxAggregateInput } from './csp-inmate-temporary-status-max-aggregate.input';

@ArgsType()
export class CspInmateTemporaryStatusGroupByArgs {

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereInput)
    where?: CspInmateTemporaryStatusWhereInput;

    @Field(() => [CspInmateTemporaryStatusOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspInmateTemporaryStatusOrderByWithAggregationInput>;

    @Field(() => [CspInmateTemporaryStatusScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspInmateTemporaryStatusScalarFieldEnum>;

    @Field(() => CspInmateTemporaryStatusScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspInmateTemporaryStatusScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspInmateTemporaryStatusCountAggregateInput, {nullable:true})
    _count?: CspInmateTemporaryStatusCountAggregateInput;

    @Field(() => CspInmateTemporaryStatusMinAggregateInput, {nullable:true})
    _min?: CspInmateTemporaryStatusMinAggregateInput;

    @Field(() => CspInmateTemporaryStatusMaxAggregateInput, {nullable:true})
    _max?: CspInmateTemporaryStatusMaxAggregateInput;
}
