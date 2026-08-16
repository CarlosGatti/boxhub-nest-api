import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionStatus } from './defined-organization-form-submission-status.enum';

@InputType()
export class EnumDefinedOrganizationFormSubmissionStatusFieldUpdateOperationsInput {

    @Field(() => DefinedOrganizationFormSubmissionStatus, {nullable:true})
    set?: keyof typeof DefinedOrganizationFormSubmissionStatus;
}
