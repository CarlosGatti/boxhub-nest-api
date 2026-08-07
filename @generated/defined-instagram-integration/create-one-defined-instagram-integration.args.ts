import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateInput } from './defined-instagram-integration-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedInstagramIntegrationArgs {

    @Field(() => DefinedInstagramIntegrationCreateInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateInput)
    data!: DefinedInstagramIntegrationCreateInput;
}
