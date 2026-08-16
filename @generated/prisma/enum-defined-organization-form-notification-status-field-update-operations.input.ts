import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormNotificationStatus } from './defined-organization-form-notification-status.enum';

@InputType()
export class EnumDefinedOrganizationFormNotificationStatusFieldUpdateOperationsInput {

    @Field(() => DefinedOrganizationFormNotificationStatus, {nullable:true})
    set?: keyof typeof DefinedOrganizationFormNotificationStatus;
}
