import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionOrderByWithAggregationInput } from './csp-display-session-order-by-with-aggregation.input';
import { CspDisplaySessionScalarFieldEnum } from './csp-display-session-scalar-field.enum';
import { CspDisplaySessionScalarWhereWithAggregatesInput } from './csp-display-session-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspDisplaySessionCountAggregateInput } from './csp-display-session-count-aggregate.input';
import { CspDisplaySessionMinAggregateInput } from './csp-display-session-min-aggregate.input';
import { CspDisplaySessionMaxAggregateInput } from './csp-display-session-max-aggregate.input';

@ArgsType()
export class CspDisplaySessionGroupByArgs {

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    @Type(() => CspDisplaySessionWhereInput)
    where?: CspDisplaySessionWhereInput;

    @Field(() => [CspDisplaySessionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspDisplaySessionOrderByWithAggregationInput>;

    @Field(() => [CspDisplaySessionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspDisplaySessionScalarFieldEnum>;

    @Field(() => CspDisplaySessionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspDisplaySessionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspDisplaySessionCountAggregateInput, {nullable:true})
    _count?: CspDisplaySessionCountAggregateInput;

    @Field(() => CspDisplaySessionMinAggregateInput, {nullable:true})
    _min?: CspDisplaySessionMinAggregateInput;

    @Field(() => CspDisplaySessionMaxAggregateInput, {nullable:true})
    _max?: CspDisplaySessionMaxAggregateInput;
}
