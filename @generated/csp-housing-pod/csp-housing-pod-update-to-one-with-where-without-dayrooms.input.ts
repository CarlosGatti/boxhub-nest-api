import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';
import { Type } from 'class-transformer';
import { CspHousingPodUpdateWithoutDayroomsInput } from './csp-housing-pod-update-without-dayrooms.input';

@InputType()
export class CspHousingPodUpdateToOneWithWhereWithoutDayroomsInput {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;

    @Field(() => CspHousingPodUpdateWithoutDayroomsInput, {nullable:false})
    @Type(() => CspHousingPodUpdateWithoutDayroomsInput)
    data!: CspHousingPodUpdateWithoutDayroomsInput;
}
