import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspShiftHandoffArgs {

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereInput)
    where?: CspShiftHandoffWhereInput;
}
