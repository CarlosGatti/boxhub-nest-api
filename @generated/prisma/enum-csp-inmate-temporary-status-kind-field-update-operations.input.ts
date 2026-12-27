import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from './csp-inmate-temporary-status-kind.enum';

@InputType()
export class EnumCspInmateTemporaryStatusKindFieldUpdateOperationsInput {

    @Field(() => CspInmateTemporaryStatusKind, {nullable:true})
    set?: keyof typeof CspInmateTemporaryStatusKind;
}
