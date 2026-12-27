import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomCreateManyPodInput } from './csp-housing-dayroom-create-many-pod.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingDayroomCreateManyPodInputEnvelope {

    @Field(() => [CspHousingDayroomCreateManyPodInput], {nullable:false})
    @Type(() => CspHousingDayroomCreateManyPodInput)
    data!: Array<CspHousingDayroomCreateManyPodInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
