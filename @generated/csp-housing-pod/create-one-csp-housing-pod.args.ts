import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodCreateInput } from './csp-housing-pod-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspHousingPodArgs {

    @Field(() => CspHousingPodCreateInput, {nullable:false})
    @Type(() => CspHousingPodCreateInput)
    data!: CspHousingPodCreateInput;
}
