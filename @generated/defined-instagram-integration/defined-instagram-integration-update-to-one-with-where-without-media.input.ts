import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationUpdateWithoutMediaInput } from './defined-instagram-integration-update-without-media.input';

@InputType()
export class DefinedInstagramIntegrationUpdateToOneWithWhereWithoutMediaInput {

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationUpdateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateWithoutMediaInput)
    data!: DefinedInstagramIntegrationUpdateWithoutMediaInput;
}
