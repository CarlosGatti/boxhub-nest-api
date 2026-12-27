import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffCreateInput } from './csp-shift-handoff-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspShiftHandoffArgs {

    @Field(() => CspShiftHandoffCreateInput, {nullable:false})
    @Type(() => CspShiftHandoffCreateInput)
    data!: CspShiftHandoffCreateInput;
}
