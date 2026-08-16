import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCreateManyOrganizationInput } from './defined-organization-form-submission-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationFormSubmissionCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationFormSubmissionCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
