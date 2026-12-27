import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspHousingPodArgs {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;
}
