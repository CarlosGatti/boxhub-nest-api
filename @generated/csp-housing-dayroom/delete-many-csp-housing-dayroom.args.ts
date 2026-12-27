import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspHousingDayroomArgs {

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereInput)
    where?: CspHousingDayroomWhereInput;
}
