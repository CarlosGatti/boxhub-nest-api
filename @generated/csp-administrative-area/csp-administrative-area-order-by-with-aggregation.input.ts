import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspAdministrativeAreaCountOrderByAggregateInput } from './csp-administrative-area-count-order-by-aggregate.input';
import { CspAdministrativeAreaAvgOrderByAggregateInput } from './csp-administrative-area-avg-order-by-aggregate.input';
import { CspAdministrativeAreaMaxOrderByAggregateInput } from './csp-administrative-area-max-order-by-aggregate.input';
import { CspAdministrativeAreaMinOrderByAggregateInput } from './csp-administrative-area-min-order-by-aggregate.input';
import { CspAdministrativeAreaSumOrderByAggregateInput } from './csp-administrative-area-sum-order-by-aggregate.input';

@InputType()
export class CspAdministrativeAreaOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    areaType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspAdministrativeAreaCountOrderByAggregateInput, {nullable:true})
    _count?: CspAdministrativeAreaCountOrderByAggregateInput;

    @Field(() => CspAdministrativeAreaAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspAdministrativeAreaAvgOrderByAggregateInput;

    @Field(() => CspAdministrativeAreaMaxOrderByAggregateInput, {nullable:true})
    _max?: CspAdministrativeAreaMaxOrderByAggregateInput;

    @Field(() => CspAdministrativeAreaMinOrderByAggregateInput, {nullable:true})
    _min?: CspAdministrativeAreaMinOrderByAggregateInput;

    @Field(() => CspAdministrativeAreaSumOrderByAggregateInput, {nullable:true})
    _sum?: CspAdministrativeAreaSumOrderByAggregateInput;
}
