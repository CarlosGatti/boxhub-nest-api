import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from './csp-inmate-temporary-status-kind.enum';

@InputType()
export class NestedEnumCspInmateTemporaryStatusKindFilter {

    @Field(() => CspInmateTemporaryStatusKind, {nullable:true})
    equals?: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => [CspInmateTemporaryStatusKind], {nullable:true})
    in?: Array<keyof typeof CspInmateTemporaryStatusKind>;

    @Field(() => [CspInmateTemporaryStatusKind], {nullable:true})
    notIn?: Array<keyof typeof CspInmateTemporaryStatusKind>;

    @Field(() => NestedEnumCspInmateTemporaryStatusKindFilter, {nullable:true})
    not?: NestedEnumCspInmateTemporaryStatusKindFilter;
}
