import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCreateManyInput } from './defined-organization-form-submission-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationFormSubmissionArgs {

    @Field(() => [DefinedOrganizationFormSubmissionCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionCreateManyInput)
    data!: Array<DefinedOrganizationFormSubmissionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
