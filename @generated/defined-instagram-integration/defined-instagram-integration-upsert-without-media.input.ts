import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationUpdateWithoutMediaInput } from './defined-instagram-integration-update-without-media.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateWithoutMediaInput } from './defined-instagram-integration-create-without-media.input';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';

@InputType()
export class DefinedInstagramIntegrationUpsertWithoutMediaInput {

    @Field(() => DefinedInstagramIntegrationUpdateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateWithoutMediaInput)
    update!: DefinedInstagramIntegrationUpdateWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationCreateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateWithoutMediaInput)
    create!: DefinedInstagramIntegrationCreateWithoutMediaInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;
}
