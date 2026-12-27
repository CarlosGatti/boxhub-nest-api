import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateInput } from './csp-shift-handoff-request-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspShiftHandoffRequestArgs {

    @Field(() => CspShiftHandoffRequestCreateInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateInput)
    data!: CspShiftHandoffRequestCreateInput;
}
