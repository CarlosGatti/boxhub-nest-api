import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateOrderByWithAggregationInput } from './csp-inmate-order-by-with-aggregation.input';
import { CspInmateScalarFieldEnum } from './csp-inmate-scalar-field.enum';
import { CspInmateScalarWhereWithAggregatesInput } from './csp-inmate-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspInmateCountAggregateInput } from './csp-inmate-count-aggregate.input';
import { CspInmateMinAggregateInput } from './csp-inmate-min-aggregate.input';
import { CspInmateMaxAggregateInput } from './csp-inmate-max-aggregate.input';

@ArgsType()
export class CspInmateGroupByArgs {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => [CspInmateOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspInmateOrderByWithAggregationInput>;

    @Field(() => [CspInmateScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspInmateScalarFieldEnum>;

    @Field(() => CspInmateScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspInmateScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspInmateCountAggregateInput, {nullable:true})
    _count?: CspInmateCountAggregateInput;

    @Field(() => CspInmateMinAggregateInput, {nullable:true})
    _min?: CspInmateMinAggregateInput;

    @Field(() => CspInmateMaxAggregateInput, {nullable:true})
    _max?: CspInmateMaxAggregateInput;
}
