import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormNotificationStatus } from './defined-organization-form-notification-status.enum';
import { NestedEnumDefinedOrganizationFormNotificationStatusFilter } from './nested-enum-defined-organization-form-notification-status-filter.input';

@InputType()
export class EnumDefinedOrganizationFormNotificationStatusFilter {

    @Field(() => DefinedOrganizationFormNotificationStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationFormNotificationStatus;

    @Field(() => [DefinedOrganizationFormNotificationStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationFormNotificationStatus>;

    @Field(() => [DefinedOrganizationFormNotificationStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationFormNotificationStatus>;

    @Field(() => NestedEnumDefinedOrganizationFormNotificationStatusFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationFormNotificationStatusFilter;
}
