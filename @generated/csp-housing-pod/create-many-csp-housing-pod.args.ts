import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodCreateManyInput } from './csp-housing-pod-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspHousingPodArgs {

    @Field(() => [CspHousingPodCreateManyInput], {nullable:false})
    @Type(() => CspHousingPodCreateManyInput)
    data!: Array<CspHousingPodCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
