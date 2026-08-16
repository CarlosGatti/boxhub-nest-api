import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryTagSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    organizationId?: true;
}
