import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspShiftHandoffRequestArgs {

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereInput)
    where?: CspShiftHandoffRequestWhereInput;
}
