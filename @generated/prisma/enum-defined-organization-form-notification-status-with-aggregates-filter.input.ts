import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormNotificationStatus } from './defined-organization-form-notification-status.enum';
import { NestedEnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter } from './nested-enum-defined-organization-form-notification-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDefinedOrganizationFormNotificationStatusFilter } from './nested-enum-defined-organization-form-notification-status-filter.input';

@InputType()
export class EnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter {

    @Field(() => DefinedOrganizationFormNotificationStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationFormNotificationStatus;

    @Field(() => [DefinedOrganizationFormNotificationStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationFormNotificationStatus>;

    @Field(() => [DefinedOrganizationFormNotificationStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationFormNotificationStatus>;

    @Field(() => NestedEnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationFormNotificationStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDefinedOrganizationFormNotificationStatusFilter, {nullable:true})
    _min?: NestedEnumDefinedOrganizationFormNotificationStatusFilter;

    @Field(() => NestedEnumDefinedOrganizationFormNotificationStatusFilter, {nullable:true})
    _max?: NestedEnumDefinedOrganizationFormNotificationStatusFilter;
}
