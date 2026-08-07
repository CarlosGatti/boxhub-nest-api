import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationCreateManyInput } from './defined-organization-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationArgs {

    @Field(() => [DefinedOrganizationCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationCreateManyInput)
    data!: Array<DefinedOrganizationCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
