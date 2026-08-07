import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateManyInput } from './defined-instagram-integration-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedInstagramIntegrationArgs {

    @Field(() => [DefinedInstagramIntegrationCreateManyInput], {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateManyInput)
    data!: Array<DefinedInstagramIntegrationCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
