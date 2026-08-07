import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationUpdateWithoutOrganizationInput } from './defined-instagram-integration-update-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateWithoutOrganizationInput } from './defined-instagram-integration-create-without-organization.input';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';

@InputType()
export class DefinedInstagramIntegrationUpsertWithoutOrganizationInput {

    @Field(() => DefinedInstagramIntegrationUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateWithoutOrganizationInput)
    update!: DefinedInstagramIntegrationUpdateWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateWithoutOrganizationInput)
    create!: DefinedInstagramIntegrationCreateWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;
}
