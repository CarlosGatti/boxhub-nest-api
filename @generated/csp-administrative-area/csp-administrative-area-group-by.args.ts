import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaOrderByWithAggregationInput } from './csp-administrative-area-order-by-with-aggregation.input';
import { CspAdministrativeAreaScalarFieldEnum } from './csp-administrative-area-scalar-field.enum';
import { CspAdministrativeAreaScalarWhereWithAggregatesInput } from './csp-administrative-area-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspAdministrativeAreaCountAggregateInput } from './csp-administrative-area-count-aggregate.input';
import { CspAdministrativeAreaAvgAggregateInput } from './csp-administrative-area-avg-aggregate.input';
import { CspAdministrativeAreaSumAggregateInput } from './csp-administrative-area-sum-aggregate.input';
import { CspAdministrativeAreaMinAggregateInput } from './csp-administrative-area-min-aggregate.input';
import { CspAdministrativeAreaMaxAggregateInput } from './csp-administrative-area-max-aggregate.input';

@ArgsType()
export class CspAdministrativeAreaGroupByArgs {

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    where?: CspAdministrativeAreaWhereInput;

    @Field(() => [CspAdministrativeAreaOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspAdministrativeAreaOrderByWithAggregationInput>;

    @Field(() => [CspAdministrativeAreaScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspAdministrativeAreaScalarFieldEnum>;

    @Field(() => CspAdministrativeAreaScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspAdministrativeAreaScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspAdministrativeAreaCountAggregateInput, {nullable:true})
    _count?: CspAdministrativeAreaCountAggregateInput;

    @Field(() => CspAdministrativeAreaAvgAggregateInput, {nullable:true})
    _avg?: CspAdministrativeAreaAvgAggregateInput;

    @Field(() => CspAdministrativeAreaSumAggregateInput, {nullable:true})
    _sum?: CspAdministrativeAreaSumAggregateInput;

    @Field(() => CspAdministrativeAreaMinAggregateInput, {nullable:true})
    _min?: CspAdministrativeAreaMinAggregateInput;

    @Field(() => CspAdministrativeAreaMaxAggregateInput, {nullable:true})
    _max?: CspAdministrativeAreaMaxAggregateInput;
}
